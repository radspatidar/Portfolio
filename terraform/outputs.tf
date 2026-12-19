output "s3_bucket_name" {
  description = "Portfolio S3 bucket name"
  value       = aws_s3_bucket.portfolio.id
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID"
  value       = aws_cloudfront_distribution.portfolio-cf-distribution.id
}

output "cloudfront_domain_name" {
  description = "CloudFront domain name"
  value       = aws_cloudfront_distribution.portfolio-cf-distribution.domain_name
}

output "portfolio_url" {
  description = "Live portfolio URL"
  value       = "https://${aws_cloudfront_distribution.portfolio-cf-distribution.domain_name}"
}