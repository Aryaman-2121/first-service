#!/usr/bin/env python3

"""
Copyright (c) 2025 Eventful India Marketing Services, India
Cost Analysis Script - Taxonomy Service
Generates cost reports and optimization recommendations
"""

import boto3
import json
from datetime import datetime, timedelta
from typing import Dict, List, Any
import argparse

class TaxonomyCostAnalyzer:
    """Cost analyzer for taxonomy service infrastructure"""
    
    def __init__(self, environment: str):
        self.environment = environment
        self.service_name = "taxonomy"
        self.service_port = 3201
        
        # AWS clients
        self.ce_client = boto3.client('ce')  # Cost Explorer
        self.lambda_client = boto3.client('lambda')
        self.rds_client = boto3.client('rds')
        self.elasticache_client = boto3.client('elasticache')
    
    def get_lambda_costs(self) -> Dict[str, Any]:
        """Get Lambda function costs and usage metrics"""
        
        end_date = datetime.now().date()
        start_date = end_date - timedelta(days=30)
        
        response = self.ce_client.get_cost_and_usage(
            TimePeriod={
                'Start': start_date.strftime('%Y-%m-%d'),
                'End': end_date.strftime('%Y-%m-%d')
            },
            Granularity='DAILY',
            Metrics=['BlendedCost', 'UsageQuantity'],
            GroupBy=[
                {
                    'Type': 'DIMENSION',
                    'Key': 'SERVICE'
                }
            ],
            Filter={
                'Dimensions': {
                    'Key': 'SERVICE',
                    'Values': ['AWS Lambda']
                }
            }
        )
        
        return response
    
    def get_database_costs(self) -> Dict[str, Any]:
        """Get RDS costs and performance metrics"""
        
        cluster_id = f"taxonomy-{self.environment}"
        
        # Get cluster information
        clusters = self.rds_client.describe_db_clusters(
            DBClusterIdentifier=cluster_id
        )
        
        return clusters['DBClusters'][0] if clusters['DBClusters'] else {}
    
    def get_cache_costs(self) -> Dict[str, Any]:
        """Get ElastiCache costs and metrics"""
        
        replication_group_id = f"taxonomy-{self.environment}"
        
        groups = self.elasticache_client.describe_replication_groups(
            ReplicationGroupId=replication_group_id
        )
        
        return groups['ReplicationGroups'][0] if groups['ReplicationGroups'] else {}
    
    def generate_cost_report(self) -> Dict[str, Any]:
        """Generate comprehensive cost report"""
        
        report = {
            'service': self.service_name,
            'port': self.service_port,
            'environment': self.environment,
            'generated_at': datetime.now().isoformat(),
            'period': '30_days',
            'costs': {},
            'recommendations': []
        }
        
        # Lambda costs
        lambda_data = self.get_lambda_costs()
        lambda_cost = sum(float(day['Total']['BlendedCost']['Amount']) 
                         for result in lambda_data['ResultsByTime'] 
                         for day in result['Groups'] 
                         if 'Lambda' in day['Keys'][0])
        
        report['costs']['lambda'] = {
            'monthly_cost_usd': round(lambda_cost, 2),
            'service': 'AWS Lambda'
        }
        
        # Database costs (estimated)
        db_data = self.get_database_costs()
        if db_data:
            # Estimate based on instance class
            instance_class = db_data.get('DBClusterMembers', [{}])[0].get('DBInstanceClass', '')
            estimated_monthly_cost = self._estimate_rds_cost(instance_class)
            
            report['costs']['database'] = {
                'monthly_cost_usd': estimated_monthly_cost,
                'instance_class': instance_class,
                'multi_az': db_data.get('MultiAZ', False)
            }
        
        # Cache costs (estimated)
        cache_data = self.get_cache_costs()
        if cache_data:
            node_type = cache_data.get('NodeGroups', [{}])[0].get('NodeGroupMembers', [{}])[0].get('CacheClusterId', '')
            estimated_cache_cost = self._estimate_cache_cost(node_type)
            
            report['costs']['cache'] = {
                'monthly_cost_usd': estimated_cache_cost,
                'node_type': node_type,
                'num_nodes': len(cache_data.get('NodeGroups', [{}])[0].get('NodeGroupMembers', []))
            }
        
        # Calculate total costs
        total_cost = sum(component['monthly_cost_usd'] for component in report['costs'].values())
        report['costs']['total_monthly_usd'] = round(total_cost, 2)
        
        # Generate recommendations
        report['recommendations'] = self._generate_recommendations(report['costs'])
        
        return report
    
    def _estimate_rds_cost(self, instance_class: str) -> float:
        """Estimate RDS Aurora cost based on instance class"""
        
        # Simplified cost estimation (actual costs vary by region and usage)
        cost_mapping = {
            'db.t4g.medium': 85.0,   # ~$0.058/hour * 730 hours * 2 instances
            'db.r6g.large': 280.0,   # ~$0.192/hour * 730 hours * 2 instances
            'db.r6g.xlarge': 560.0   # ~$0.384/hour * 730 hours * 2 instances
        }
        
        return cost_mapping.get(instance_class, 100.0)  # Default estimate
    
    def _estimate_cache_cost(self, node_type: str) -> float:
        """Estimate ElastiCache cost based on node type"""
        
        cost_mapping = {
            'cache.t4g.micro': 15.0,   # ~$0.021/hour * 730 hours
            'cache.r6g.large': 220.0   # ~$0.302/hour * 730 hours
        }
        
        return cost_mapping.get(node_type, 50.0)  # Default estimate
    
    def _generate_recommendations(self, costs: Dict[str, Any]) -> List[Dict[str, str]]:
        """Generate cost optimization recommendations"""
        
        recommendations = []
        
        # Lambda optimization
        if costs.get('lambda', {}).get('monthly_cost_usd', 0) > 100:
            recommendations.append({
                'category': 'lambda',
                'priority': 'medium',
                'recommendation': 'Consider using Provisioned Concurrency for predictable workloads',
                'estimated_savings': '15-20%'
            })
        
        # Database optimization
        if costs.get('database', {}).get('monthly_cost_usd', 0) > 200:
            recommendations.append({
                'category': 'database',
                'priority': 'high',
                'recommendation': 'Enable Aurora Serverless v2 auto-pause for development environments',
                'estimated_savings': '60-80% for development'
            })
        
        # Cache optimization
        if costs.get('cache', {}).get('monthly_cost_usd', 0) > 100:
            recommendations.append({
                'category': 'cache', 
                'priority': 'low',
                'recommendation': 'Consider Reserved Instances for production cache nodes',
                'estimated_savings': '30-40%'
            })
        
        # Overall recommendations
        total_cost = costs.get('total_monthly_usd', 0)
        if total_cost > 500:
            recommendations.append({
                'category': 'general',
                'priority': 'high', 
                'recommendation': 'Implement comprehensive auto-scaling and scheduling policies',
                'estimated_savings': '25-35%'
            })
        
        return recommendations

def main():
    parser = argparse.ArgumentParser(description='Generate cost report for taxonomy service')
    parser.add_argument('--environment', choices=['development', 'staging', 'production'], 
                       default='development', help='Target environment')
    parser.add_argument('--output', default='cost-report.json', help='Output file path')
    parser.add_argument('--format', choices=['json', 'text'], default='json', help='Output format')
    
    args = parser.parse_args()
    
    analyzer = TaxonomyCostAnalyzer(args.environment)
    report = analyzer.generate_cost_report()
    
    if args.format == 'json':
        with open(args.output, 'w') as f:
            json.dump(report, f, indent=2, default=str)
        print(f"✅ Cost report generated: {args.output}")
    else:
        # Text format output
        print(f"\n📊 TAXONOMY SERVICE COST REPORT ({args.environment.upper()})")
        print("=" * 60)
        print(f"Generated: {report['generated_at']}")
        print(f"Service: {report['service']} (port {report['port']})")
        print(f"Environment: {report['environment']}")
        print(f"Period: {report['period']}")
        print()
        
        print("💰 MONTHLY COSTS:")
        for component, cost_data in report['costs'].items():
            if component != 'total_monthly_usd':
                print(f"  {component.capitalize()}: ${cost_data['monthly_cost_usd']:.2f}")
        print(f"  TOTAL: ${report['costs']['total_monthly_usd']:.2f}")
        print()
        
        if report['recommendations']:
            print("🎯 OPTIMIZATION RECOMMENDATIONS:")
            for rec in report['recommendations']:
                print(f"  [{rec['priority'].upper()}] {rec['category'].capitalize()}: {rec['recommendation']}")
                print(f"    Estimated Savings: {rec['estimated_savings']}")
            print()

if __name__ == "__main__":
    main()
