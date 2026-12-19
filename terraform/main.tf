resource "aws_s3_bucket" "portfolio" {
  bucket = var.bucket_name
}


resource "aws_s3_bucket_public_access_block" "portfolio-block" {
  bucket = aws_s3_bucket.portfolio.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}


resource "aws_s3_bucket_ownership_controls" "portfolio-control" {
  bucket = aws_s3_bucket.portfolio.id

  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}


resource "aws_s3_bucket_server_side_encryption_configuration" "portfolio_encryption" {
  bucket = aws_s3_bucket.portfolio.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}


resource "aws_cloudfront_origin_access_control" "portfolio-oac" {
  name                              = "${var.project_name}-oac"
  description                       = "OAC for portfolio S3 bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}


resource "aws_cloudfront_cache_policy" "portfolio_cache" {
  name        = "${var.project_name}-cache-policy"
  comment     = "Cache policy for React portfolio"

  min_ttl     = 0
  default_ttl = 3600
  max_ttl     = 31536000

  parameters_in_cache_key_and_forwarded_to_origin {
    enable_accept_encoding_gzip   = true
    enable_accept_encoding_brotli = true

    cookies_config {
      cookie_behavior = "none"
    }

    headers_config {
      header_behavior = "none"
    }

    query_strings_config {
      query_string_behavior = "none"
    }
  }
}


resource "aws_cloudfront_distribution" "portfolio-cf-distribution" {
  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"
  comment             = "Radhika Patidar DevOps Portfolio"

  price_class = "PriceClass_100"

  origin {
    domain_name = aws_s3_bucket.portfolio.bucket_regional_domain_name
    origin_id   = "portfolio-s3-origin"

    origin_access_control_id = aws_cloudfront_origin_access_control.portfolio-oac.id
  }

    default_cache_behavior {
        target_origin_id = "portfolio-s3-origin"

        viewer_protocol_policy = "redirect-to-https"

        allowed_methods = ["GET", "HEAD"]
        cached_methods  = ["GET", "HEAD"]

        compress        = true
        cache_policy_id = aws_cloudfront_cache_policy.portfolio_cache.id
    }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}


data "aws_iam_policy_document" "portfolio-iam" {
  statement {
    sid    = "AllowCloudFrontServicePrincipal"
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    actions = [
      "s3:GetObject"
    ]

    resources = [
      "${aws_s3_bucket.portfolio.arn}/*"
    ]

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"

      values = [
        aws_cloudfront_distribution.portfolio-cf-distribution.arn
      ]
    }
  }
}


resource "aws_s3_bucket_policy" "portfolio-policy" {
  bucket = aws_s3_bucket.portfolio.id
  policy = data.aws_iam_policy_document.portfolio-iam.json

  depends_on = [
    aws_s3_bucket_public_access_block.portfolio-block
  ]
}


resource "aws_s3_object" "portfolio_files" {
  for_each = fileset(local.build_path, "**/*")

  bucket = aws_s3_bucket.portfolio.id
  key    = each.value
  source = "${local.build_path}/${each.value}"

  source_hash = filemd5("${local.build_path}/${each.value}")

  content_type = lookup(
    local.mime_types,
    lower(element(reverse(split(".", each.value)), 0)),
    "application/octet-stream"
  )

  cache_control = startswith(each.value, "assets/") ? (
    "public, max-age=31536000, immutable"
  ) : (
    "no-cache, max-age=0, must-revalidate"
  )

  depends_on = [
    aws_s3_bucket_ownership_controls.portfolio-control,
    aws_s3_bucket_server_side_encryption_configuration.portfolio_encryption
  ]
}