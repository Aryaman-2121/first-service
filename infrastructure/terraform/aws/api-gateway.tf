/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * API Gateway Integration - Taxonomy Service
 * Registry: 7 endpoints, 600 RPM, JWT auth
 */

# API Gateway resource for taxonomy service
resource "aws_api_gateway_resource" "taxonomy" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  parent_id   = data.aws_api_gateway_rest_api.eventzr.root_resource_id
  path_part   = "taxonomy"
}

# Proxy resource for all taxonomy endpoints
resource "aws_api_gateway_resource" "taxonomy_proxy" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  parent_id   = aws_api_gateway_resource.taxonomy.id
  path_part   = "{proxy+}"
}

# Method: ANY for proxy integration
resource "aws_api_gateway_method" "taxonomy_proxy" {
  rest_api_id   = data.aws_api_gateway_rest_api.eventzr.id
  resource_id   = aws_api_gateway_resource.taxonomy_proxy.id
  http_method   = "ANY"
  authorization = "CUSTOM"
  authorizer_id = data.aws_api_gateway_authorizer.jwt.id

  request_parameters = {
    "method.request.path.proxy" = true
    "method.request.header.Authorization" = true
  }
}

# Lambda integration for taxonomy service
resource "aws_api_gateway_integration" "taxonomy_lambda" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  resource_id = aws_api_gateway_resource.taxonomy_proxy.id
  http_method = aws_api_gateway_method.taxonomy_proxy.http_method

  integration_http_method = "POST"
  type                   = "AWS_PROXY"
  uri                    = aws_lambda_function.taxonomy.invoke_arn

  timeout_milliseconds = 29000  # Just under Lambda timeout

  # Request transformation
  request_templates = {
    "application/json" = jsonencode({
      body = "$util.escapeJavaScript($input.body)"
      headers = {
        "Content-Type" = "$input.params('Content-Type')"
        "Authorization" = "$input.params('Authorization')"
        "X-Tenant-Id" = "$input.params('X-Tenant-Id')"
        "X-Correlation-Id" = "$input.params('X-Correlation-Id')"
      }
      pathParameters = "$input.params().path"
      queryStringParameters = "$input.params().querystring"
    })
  }
}

# Method response configuration
resource "aws_api_gateway_method_response" "taxonomy_200" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  resource_id = aws_api_gateway_resource.taxonomy_proxy.id
  http_method = aws_api_gateway_method.taxonomy_proxy.http_method
  status_code = "200"

  response_headers = {
    "Access-Control-Allow-Origin"  = true
    "Access-Control-Allow-Headers" = true
    "Access-Control-Allow-Methods" = true
    "X-RateLimit-Remaining"       = true
    "X-RateLimit-Reset"           = true
  }

  response_models = {
    "application/json" = "Empty"
  }
}

# Integration response
resource "aws_api_gateway_integration_response" "taxonomy_200" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  resource_id = aws_api_gateway_resource.taxonomy_proxy.id
  http_method = aws_api_gateway_method.taxonomy_proxy.http_method
  status_code = aws_api_gateway_method_response.taxonomy_200.status_code

  response_headers = {
    "Access-Control-Allow-Origin"  = "'*'"
    "Access-Control-Allow-Headers" = "'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token,X-Tenant-Id,X-Correlation-Id'"
    "Access-Control-Allow-Methods" = "'GET,POST,PUT,DELETE,OPTIONS'"
    "X-RateLimit-Remaining"       = "integration.response.header.X-RateLimit-Remaining"
    "X-RateLimit-Reset"           = "integration.response.header.X-RateLimit-Reset"
  }
}

# Rate limiting usage plan (Registry: 600 RPM)
resource "aws_api_gateway_usage_plan" "taxonomy" {
  name = "taxonomy-${var.environment}"

  api_stages {
    api_id = data.aws_api_gateway_rest_api.eventzr.id
    stage  = var.environment
  }

  throttle_settings {
    rate_limit  = 600  # Registry requirement
    burst_limit = 1200 # 2x rate for bursts
  }

  quota_settings {
    limit  = var.environment == "production" ? 500000 : 50000  # Monthly quota
    period = "MONTH"
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-usage-plan-${var.environment}"
    Type = "api-rate-limiting"
  })
}

# Data source for shared JWT authorizer
data "aws_api_gateway_authorizer" "jwt" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  name        = "jwt-authorizer-${var.environment}"
}
