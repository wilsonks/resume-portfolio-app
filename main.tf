  terraform {
    required_providers {
      null   = {
        source  = "hashicorp/null"
        version = "3.3.0"
      }
      aws = {
        source  = "hashicorp/aws"
        version = "~> 5.0"
      }
    }
  }

  provider "aws" {
    region = "ap-south-1"
    profile = "wilson-admin"
  }

  provider "aws" {
    alias   = "virginia"
    region  = "us-east-1"
    profile = "wilson-admin"
  }

  locals {
    website_path = "${path.module}/frontend/dist"
    website_files = fileset(local.website_path, "**/*")
  }

  resource "aws_s3_bucket" "static_site_bucket" {
    bucket = "resume-portfolio-app-bucket"

    tags = {
      Name = "Bucket Website Hosting"
    }
  }

  resource "aws_s3_bucket_website_configuration" "static_site_bucket_config" {
    bucket = aws_s3_bucket.static_site_bucket.id

    index_document {
      suffix = "index.html"
    }

    error_document {
      key = "index.html"
    }

  }

  resource "aws_s3_bucket_public_access_block" "public_access" {
    bucket = aws_s3_bucket.static_site_bucket.id

    block_public_acls   = false
    block_public_policy = false
    ignore_public_acls  = false
    restrict_public_buckets = false
  }

  resource "null_resource" "wait_for_public_access" {
    provisioner "local-exec" {
      command = "sleep 10"
    }
    depends_on = [aws_s3_bucket_public_access_block.public_access]
  }

  resource "aws_s3_bucket_policy" "bucket_policy" {
    bucket = aws_s3_bucket.static_site_bucket.id

    policy = jsonencode({
      Version = "2012-10-17"
      Statement = [
        {
          Effect    = "Allow"
          Principal = "*"
          Action    = [
            "s3:GetObject"
          ]
          Resource  = "${aws_s3_bucket.static_site_bucket.arn}/*"
        }
      ]
    })

    depends_on = [ null_resource.wait_for_public_access ]
  }

  resource "aws_s3_object" "website_files" {
    for_each = { for file in local.website_files : file => file }

    bucket       = aws_s3_bucket.static_site_bucket.bucket
    key          = each.value
    source       = "${local.website_path}/${each.value}"
    content_type = lookup(
      {
        html = "text/html"
        css  = "text/css"
        js   = "application/javascript"
        png  = "image/png"
        jpg  = "image/jpeg"
        jpeg = "image/jpeg"
        svg  = "image/svg+xml"
        ico  = "image/x-icon"
        json = "application/json"
      },
      element(split(".", each.value), length(split(".", each.value)) - 1),
      "application/octet-stream"
    )

    depends_on = [ aws_s3_bucket_policy.bucket_policy ]
  }

  output "website_url" {
    value = aws_s3_bucket_website_configuration.static_site_bucket_config.website_endpoint

    description = "URL of the static website hosted on S3"

  }

  resource "aws_acm_certificate" "portfolio_cert" {
    provider = aws.virginia

    domain_name = "wilsonksam.com"

    subject_alternative_names = [
      "www.wilsonksam.com"
    ]

    validation_method = "DNS"

    lifecycle {
      create_before_destroy = true
    }
  }

  output "certificate_validation" {
    value = aws_acm_certificate.portfolio_cert.domain_validation_options
    description = "Domain validation options for the ACM certificate"
  }

  #
  # resource "aws_cloudfront_distribution" "portfolio" {
  #
  #   enabled             = true
  #   price_class         = "PriceClass_200"
  #   default_root_object = "index.html"
  #
  #   aliases = [
  #     "wilsonksam.com",
  #     "www.wilsonksam.com"
  #   ]
  #
  #   origin {
  #     origin_id   = "portfolio-s3"
  #
  #     domain_name = aws_s3_bucket_website_configuration.static_site_bucket_config.website_endpoint
  #
  #     custom_origin_config {
  #       http_port              = 80
  #       https_port             = 443
  #       origin_protocol_policy = "http-only"
  #
  #       origin_ssl_protocols = [
  #         "TLSv1.2"
  #       ]
  #     }
  #   }
  #
  #   default_cache_behavior {
  #
  #     target_origin_id       = "portfolio-s3"
  #
  #     viewer_protocol_policy = "redirect-to-https"
  #
  #     allowed_methods = [
  #       "GET",
  #       "HEAD"
  #     ]
  #
  #     cached_methods = [
  #       "GET",
  #       "HEAD"
  #     ]
  #
  #     forwarded_values {
  #       query_string = false
  #
  #       cookies {
  #         forward = "none"
  #       }
  #     }
  #   }
  #
  #   custom_error_response {
  #     error_code         = 403
  #     response_code      = 200
  #     response_page_path = "/index.html"
  #   }
  #
  #   custom_error_response {
  #     error_code         = 404
  #     response_code      = 200
  #     response_page_path = "/index.html"
  #   }
  #
  #   restrictions {
  #     geo_restriction {
  #       restriction_type = "none"
  #     }
  #   }
  #
  #   viewer_certificate {
  #     acm_certificate_arn      = aws_acm_certificate.portfolio_cert.arn
  #     ssl_support_method       = "sni-only"
  #     minimum_protocol_version = "TLSv1.2_2021"
  #   }
  # }