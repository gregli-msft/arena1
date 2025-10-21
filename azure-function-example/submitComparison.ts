import { AzureFunction, Context, HttpRequest } from "@azure/functions";

interface AppInfo {
  name: string;
  url: string;
}

interface ComparisonResult {
  comparisonId: string;
  prompt: string;
  leftAppName: string;
  leftAppUrl: string;
  rightAppName: string;
  rightAppUrl: string;
  allAppsInSet: AppInfo[];  // All apps in the comparison set
  choice: 'left' | 'right' | 'both-good' | 'both-bad';
  explanation: string;
  timestamp: string;
}

const httpTrigger: AzureFunction = async function (
  context: Context,
  req: HttpRequest
): Promise<void> {
  context.log('HTTP trigger function processing a comparison submission.');

  // Set CORS headers
  context.res = {
    headers: {
      'Access-Control-Allow-Origin': '*', // In production, set this to your Static Web App domain
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  };

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    context.res.status = 200;
    return;
  }

  // Validate request method
  if (req.method !== 'POST') {
    context.res = {
      ...context.res,
      status: 405,
      body: { error: 'Method not allowed. Use POST.' }
    };
    return;
  }

  try {
    const result: ComparisonResult = req.body;

    // Validate required fields
    if (!result.comparisonId || !result.choice || !result.explanation) {
      context.res = {
        ...context.res,
        status: 400,
        body: { error: 'Missing required fields: comparisonId, choice, or explanation' }
      };
      return;
    }

    // Validate choice
    const validChoices = ['left', 'right', 'both-good', 'both-bad'];
    if (!validChoices.includes(result.choice)) {
      context.res = {
        ...context.res,
        status: 400,
        body: { error: 'Invalid choice value' }
      };
      return;
    }

    // TODO: Store the result in your database
    // Example with Azure Table Storage:
    // const tableService = azure.createTableService();
    // const entity = {
    //   PartitionKey: { '_': result.comparisonId },
    //   RowKey: { '_': Date.now().toString() },
    //   ...result
    // };
    // await tableService.insertEntity('ComparisonResults', entity);

    // Example with Cosmos DB:
    // const cosmosClient = new CosmosClient(connectionString);
    // const database = cosmosClient.database('arena');
    // const container = database.container('results');
    // await container.items.create(result);

    // Log the result for now
    context.log('Comparison result:', JSON.stringify(result, null, 2));

    // Return success response
    context.res = {
      ...context.res,
      status: 200,
      body: {
        success: true,
        message: 'Comparison result received successfully',
        id: result.comparisonId,
        timestamp: new Date().toISOString()
      }
    };

  } catch (error) {
    context.log.error('Error processing comparison submission:', error);
    
    context.res = {
      ...context.res,
      status: 500,
      body: {
        error: 'Internal server error',
        message: error.message
      }
    };
  }
};

export default httpTrigger;
