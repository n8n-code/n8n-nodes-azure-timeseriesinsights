import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureTimeseriesinsightsApi implements ICredentialType {
        name = 'N8nDevAzureTimeseriesinsightsApi';

        displayName = 'Azure Timeseriesinsights API';

        icon: Icon = { light: 'file:../nodes/AzureTimeseriesinsights/azure-timeseriesinsights.png', dark: 'file:../nodes/AzureTimeseriesinsights/azure-timeseriesinsights.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Timeseriesinsights API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
