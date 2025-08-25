# Firebase Cloud Function JavaScript Client

This project provides JavaScript code to send strings to Firebase Cloud Functions with multiple implementation methods and comprehensive error handling.

## 🚀 Quick Start

1. Include `send-to-firebase.js` in your project
2. Replace the placeholder URL with your actual Firebase Cloud Function URL
3. Call the appropriate function to send your string

## 📁 Files

- `send-to-firebase.js` - Main JavaScript library with multiple sending methods
- `firebase-example.html` - Interactive HTML interface for testing
- `README-Firebase-Setup.md` - This setup guide

## 🔧 Firebase Cloud Function Setup

### 1. Create a Firebase Cloud Function

Create a function that accepts POST requests with string data:

```javascript
const functions = require('firebase-functions');
const cors = require('cors')({origin: true});

exports.receiveString = functions.https.onRequest((req, res) => {
  return cors(req, res, () => {
    if (req.method !== 'POST') {
      return res.status(405).json({error: 'Method not allowed'});
    }

    try {
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({error: 'Message is required'});
      }

      console.log('Received message:', message);
      
      // Process your message here
      return res.status(200).json({
        success: true,
        receivedMessage: message,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      console.error('Error:', error);
      return res.status(500).json({error: 'Internal server error'});
    }
  });
});
```

### 2. Deploy the Function

```bash
firebase deploy --only functions
```

### 3. Get Your Function URL

After deployment, you'll receive a URL like:
```
https://us-central1-your-project-id.cloudfunctions.net/receiveString
```

## 💻 JavaScript Usage

### Method 1: Fetch API (Recommended)

```javascript
const functionUrl = 'https://us-central1-your-project-id.cloudfunctions.net/receiveString';
const message = 'Hello Firebase!';

sendStringToFirebase(message, functionUrl)
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Error:', error));
```

### Method 2: XMLHttpRequest

```javascript
sendStringToFirebaseXHR(message, functionUrl)
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Error:', error));
```

### Method 3: With Retry Logic

```javascript
sendStringToFirebaseWithRetry(message, functionUrl, 3)
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Failed after retries:', error));
```

### Method 4: Firebase SDK (Optional)

If you have Firebase SDK loaded:

```javascript
sendStringWithFirebaseSDK(message, 'receiveString')
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Error:', error));
```

## 🌐 HTML Testing Interface

Open `firebase-example.html` in your browser to test the functionality with a user-friendly interface that includes:

- Configuration instructions
- Input fields for URL and message
- Three test buttons for different methods
- Real-time result display

## 🔒 Security & CORS

### CORS Configuration

Your Cloud Function must include CORS headers:

```javascript
const cors = require('cors')({origin: true});
// For production, specify allowed origins:
// const cors = require('cors')({origin: ['https://yourdomain.com']});
```

### Authentication (Optional)

For secure endpoints, add Firebase Authentication:

```javascript
const admin = require('firebase-admin');

// Verify ID token
const idToken = req.headers.authorization?.split('Bearer ')[1];
if (idToken) {
  const decodedToken = await admin.auth().verifyIdToken(idToken);
  const uid = decodedToken.uid;
  // User is authenticated
}
```

## 🐛 Troubleshooting

### Common Issues

1. **CORS Error**
   - Add CORS middleware to your Cloud Function
   - Handle preflight OPTIONS requests

2. **404 Not Found**
   - Verify function URL is correct
   - Check if function is deployed successfully

3. **500 Internal Server Error**
   - Check Cloud Function logs in Firebase Console
   - Verify error handling in your function

4. **Network Error**
   - Check internet connection
   - Verify Firebase project is active

### Testing with curl

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}' \
  https://us-central1-your-project-id.cloudfunctions.net/receiveString
```

## 📋 Features

- ✅ Multiple implementation methods (Fetch, XHR, Firebase SDK)
- ✅ Comprehensive error handling
- ✅ Retry logic with exponential backoff
- ✅ Input validation
- ✅ CORS support
- ✅ Browser compatibility
- ✅ Interactive testing interface
- ✅ Production-ready code

## 🔗 Configuration

Update the `CONFIG` object in `send-to-firebase.js`:

```javascript
const CONFIG = {
    FUNCTION_URL: 'https://us-central1-YOUR-PROJECT-ID.cloudfunctions.net/YOUR-FUNCTION-NAME',
    FUNCTION_NAME: 'YOUR-FUNCTION-NAME'
};
```

## 📚 Resources

- [Firebase Cloud Functions Documentation](https://firebase.google.com/docs/functions)
- [Firebase Console](https://console.firebase.google.com/)
- [CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
