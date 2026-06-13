import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureTimeseriesinsights implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Timeseriesinsights',
                name: 'N8nDevAzureTimeseriesinsights',
                icon: { light: 'file:./azure-timeseriesinsights.png', dark: 'file:./azure-timeseriesinsights.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Time Series Insights data plane client for PAYG Preview L1 SKU environments.',
                defaults: { name: 'Azure Timeseriesinsights' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureTimeseriesinsightsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
