terraform {
  backend "s3" {
    bucket       = "s3bucketbackendfortest"
    key          = "portfolio/terraform.tfstate"
    region       = "ap-southeast-2"
    encrypt      = true
    use_lockfile = true
  }

}