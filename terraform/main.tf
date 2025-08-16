provider "aws" {
  region = "us-west-2"
}

resource "aws_instance" "app_server" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "EnterpriseAppServer"
  }
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-bucket"
  acl    = "private"

  tags = {
    Name        = "EnterpriseAppBucket"
    Environment = "Production"
  }
}
