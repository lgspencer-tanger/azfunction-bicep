@allowed([
  'dev'
  'uat'
  'prod'
])
param environment string

param location string = resourceGroup().location

var suffix = uniqueString(resourceGroup().id, environment)

module storage './storage.bicep' = {
  name: 'storage-${environment}'
  params: {
    name: 'st${suffix}'
    location: location
  }
}

module functionApp './functionapp.bicep' = {
  name: 'functionapp-${environment}'
  params: {
    name: 'func-${environment}-${suffix}'
    location: location
    storageAccountName: storage.outputs.name
  }
}

output functionAppName string = functionApp.outputs.name
output storageAccountName string = storage.outputs.name
