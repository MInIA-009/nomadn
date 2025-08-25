async function postDataToFirebase(messageText) {
    // Replace this with your actual Cloud Function URL
    const functionUrl = 'https://us-central1-your-project-id.cloudfunctions.net/receiveString';

    try {
        const response = await fetch(functionUrl, {
            method: 'POST',
            headers: {
                // Tell the server we are sending JSON
                'Content-Type': 'application/json',
            },
            // Convert the JavaScript object to a JSON string
            body: JSON.stringify({
                message: messageText 
            })
        });

        if (!response.ok) {
            // Handle HTTP errors like 4xx or 5xx
            const errorData = await response.json();
            throw new Error(`HTTP error! Status: ${response.status}, Message: ${errorData.error}`);
        }

        const result = await response.json();
        console.log('Success:', result);
        return result;

    } catch (error) {
        console.error('Error sending data:', error);
        throw error;
    }
}

// Example call:
postDataToFirebase("Hello, Firebase from the client!")
  .then(response => {
    console.log('Function returned:', response.receivedMessage);
  })
  .catch(err => {
    console.error('Failed to call function.');
  });
