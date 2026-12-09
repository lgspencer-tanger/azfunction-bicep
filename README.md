# Azure Function with Bicep

This sample deploys a Python Azure Function and its storage account to a Linux
Consumption plan. The Bicep parameter files select the `dev`, `uat`, or `prod`
environment. Resource names are generated from the resource group and environment.
Linux Consumption [retires on September 30, 2028](https://learn.microsoft.com/azure/azure-functions/consumption-plan);
use Flex Consumption for a longer-lived deployment.

## Prerequisites

- An Azure subscription and an existing resource group in a region that supports
  Linux Consumption and Python 3.11.
- Azure CLI with Bicep for local infrastructure deployments.
- For GitHub deployments, an Azure identity with permission to deploy resources
  in the resource group and an OIDC federated credential for each GitHub
  environment (`dev`, `uat`, and `prod`) that will be used. See
  [Azure Login with OIDC](https://github.com/Azure/login#configure-a-federated-identity-credential).

## Deploy infrastructure

For example, deploy the development environment:

```sh
az deployment group create \
  --resource-group <resource-group> \
  --parameters infrastructure/parameters/dev.bicepparam
```

The deployment output `functionAppName` is needed for code deployment. Replace
`dev` with `uat` or `prod` to deploy another environment. Deploy the function
code again after an infrastructure deployment, since the template manages app
settings that can be changed by code deployment.

## Deploy with GitHub Actions

Create GitHub environments named `dev`, `uat`, and `prod` as needed. For each
environment, configure:

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `AZURE_CLIENT_ID` | Azure identity client ID |
| Secret | `AZURE_TENANT_ID` | Azure tenant ID |
| Secret | `AZURE_SUBSCRIPTION_ID` | Azure subscription ID |
| Variable | `AZURE_RESOURCE_GROUP` | Existing resource group name |
| Variable | `AZURE_FUNCTIONAPP_NAME` | `functionAppName` deployment output |

Run **Deploy infrastructure** for the selected environment, set its Function App
name variable from the output, then run **Deploy function** for the same
environment. The function workflow uses Azure remote build to install the Python
dependencies.

The sample endpoint is public and responds to
`GET https://<function-app-name>.azurewebsites.net/api/hello?name=Azure`.
