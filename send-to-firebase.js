/**
 * JavaScript code to send a string to Firebase Cloud Function
 * This example shows multiple ways to send data to Firebase Cloud Functions
 */

// Method 1: Using fetch() API (Modern approach)
async function sendStringToFirebase(data, functionUrl) {
    try {
        const response = await fetch(functionUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                message: data
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Success:', result);
        return result;
    } catch (error) {
        console.error('Error sending to Firebase:', error);
        throw error;
    }
}

// Method 2: Using XMLHttpRequest (Traditional approach)
function sendStringToFirebaseXHR(data, functionUrl) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        
        xhr.open('POST', functionUrl, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.setRequestHeader('Accept', 'application/json');
        
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    try {
                        const result = JSON.parse(xhr.responseText);
                        console.log('Success:', result);
                        resolve(result);
                    } catch (e) {
                        reject(new Error('Invalid JSON response'));
                    }
                } else {
                    reject(new Error(`HTTP error! status: ${xhr.status}`));
                }
            }
        };
        
        xhr.onerror = function() {
            reject(new Error('Network error occurred'));
        };
        
        xhr.send(JSON.stringify({
            message: data
        }));
    });
}

// Method 3: Using Firebase SDK (if you have Firebase initialized)
// Note: This requires Firebase SDK to be loaded
function sendStringWithFirebaseSDK(data, functionName) {
    // Assuming Firebase is initialized and functions are imported
    if (typeof firebase !== 'undefined' && firebase.functions) {
        const functions = firebase.functions();
        const cloudFunction = functions.httpsCallable(functionName);
        
        return cloudFunction({ message: data })
            .then((result) => {
                console.log('Success:', result.data);
                return result.data;
            })
            .catch((error) => {
                console.error('Error calling Firebase function:', error);
                throw error;
            });
    } else {
        throw new Error('Firebase SDK not loaded or initialized');
    }
}

// Example usage configurations
const CONFIG = {
    // Replace with your actual Firebase Cloud Function URL
    FUNCTION_URL: 'https://us-central1-your-project-id.cloudfunctions.net/your-function-name',
    
    // Or if using Firebase SDK, just the function name
    FUNCTION_NAME: 'your-function-name'
};

// Example usage functions
async function exampleUsage() {
    const messageToSend = "Hello from JavaScript!";
    
    try {
        // Using fetch method
        console.log('Sending with fetch...');
        const result1 = await sendStringToFirebase(messageToSend, CONFIG.FUNCTION_URL);
        
        // Using XMLHttpRequest method
        console.log('Sending with XHR...');
        const result2 = await sendStringToFirebaseXHR(messageToSend, CONFIG.FUNCTION_URL);
        
        // Using Firebase SDK (uncomment if Firebase SDK is available)
        // console.log('Sending with Firebase SDK...');
        // const result3 = await sendStringWithFirebaseSDK(messageToSend, CONFIG.FUNCTION_NAME);
        
    } catch (error) {
        console.error('Failed to send message:', error);
    }
}

// Utility function to validate URL
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Enhanced function with validation and retry logic
async function sendStringToFirebaseWithRetry(data, functionUrl, maxRetries = 3) {
    if (!isValidUrl(functionUrl)) {
        throw new Error('Invalid Firebase Cloud Function URL');
    }
    
    if (!data || typeof data !== 'string') {
        throw new Error('Data must be a non-empty string');
    }
    
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`Attempt ${attempt} of ${maxRetries}`);
            return await sendStringToFirebase(data, functionUrl);
        } catch (error) {
            lastError = error;
            console.warn(`Attempt ${attempt} failed:`, error.message);
            
            if (attempt < maxRetries) {
                // Wait before retrying (exponential backoff)
                const delay = Math.pow(2, attempt) * 1000;
                console.log(`Waiting ${delay}ms before retry...`);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }
    
    throw new Error(`Failed after ${maxRetries} attempts. Last error: ${lastError.message}`);
}

// Export functions for use in other modules (if using ES6 modules)
// export { sendStringToFirebase, sendStringToFirebaseXHR, sendStringWithFirebaseSDK, sendStringToFirebaseWithRetry };

// For browser usage, attach to window object
if (typeof window !== 'undefined') {
    window.FirebaseStringSender = {
        sendString: sendStringToFirebase,
        sendStringXHR: sendStringToFirebaseXHR,
        sendStringSDK: sendStringWithFirebaseSDK,
        sendStringWithRetry: sendStringToFirebaseWithRetry,
        CONFIG: CONFIG
    };
}

// Example of how to call the function when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Firebase String Sender loaded and ready to use!');
    console.log('Example usage:');
    console.log('FirebaseStringSender.sendString("Hello World!", "your-function-url")');
});
