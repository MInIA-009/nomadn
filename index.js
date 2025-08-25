const functions = require('firebase-functions');
const cors = require('cors')({origin: true});

/**
 * An HTTP-triggered Cloud Function that receives a JSON object with a 'message' property.
 *
 * @param {functions.https.Request} req The request object.
 * @param {functions.Response} res The response object.
 */
exports.receiveString = functions.https.onRequest((req, res) => {
  // Enable CORS for the function. The 'cors' middleware handles preflight (OPTIONS) requests automatically.
  return cors(req, res, () => {
    // 1. Ensure the request is a POST request.
    if (req.method !== 'POST') {
      return res.status(405).json({error: 'Method Not Allowed'});
    }

    try {
      // 2. Firebase automatically parses JSON bodies. We can access it via `req.body`.
      // We expect a JSON object like: { "message": "your string here" }
      const { message } = req.body;
      
      // 3. Validate that the 'message' property exists and is not empty.
      if (!message) {
        return res.status(400).json({error: 'Bad Request: The "message" property is required in the JSON body.'});
      }

      // 4. Log the received message to the Firebase console for debugging.
      console.log('Received message:', message);
      
      // You can add your own logic here to process the message,
      // like saving it to Firestore, calling another API, etc.

      // 5. Send a success response back to the client.
      return res.status(200).json({
        success: true,
        receivedMessage: message,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      // 6. Handle any unexpected errors.
      console.error('Internal Server Error:', error);
      return res.status(500).json({error: 'An internal server error occurred.'});
    }
  });
});
