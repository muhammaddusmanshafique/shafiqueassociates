export async function sendContactForm(data: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  try {
    console.log("📤 Sending contact form data:", data);
    
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    console.log("📊 Response status:", response.status, response.statusText);

    let result;
    try {
      const responseText = await response.text();
      if (responseText && responseText.trim()) {
        result = JSON.parse(responseText);
      } else {
        result = { message: "Empty response from server" };
      }
    } catch (parseError: any) {
      console.error("❌ Error parsing response:", parseError);
      throw new Error("Invalid response from server");
    }

    console.log("📊 Response data:", result);

    if (!response.ok) {
      const errorMessage = result.message || result.error || `HTTP error! status: ${response.status}`;
      console.error("❌ API error:", errorMessage);
      throw new Error(errorMessage);
    }

    return result;
  } catch (error: any) {
    console.error("❌ Error sending contact form:", error);
    
    // Provide more specific error messages
    if (error.message) {
      throw error;
    } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error("Network error. Please check your internet connection and try again.");
    } else {
      throw new Error("Failed to send contact form. Please try again later.");
    }
  }
}
