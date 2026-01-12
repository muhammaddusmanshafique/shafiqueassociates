# API Documentation

Complete API reference for M. Shafique Associates website.

## Base URL

- **Development**: `http://localhost:3000`
- **Production**: `https://your-domain.com`

## Authentication

Currently, admin endpoints do not require authentication. **It is recommended to add authentication in production.**

## Contact Form API

### Submit Contact Form

Submit a new contact form submission.

**Endpoint:** `POST /api/contact`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Project Inquiry",
  "message": "I would like to know more about your services..."
}
```

**Field Validation:**
- `name`: Required, string
- `email`: Required, valid email format
- `phone`: Required, string
- `subject`: Required, string, max 500 characters
- `message`: Required, string

**Success Response (200):**
```json
{
  "success": true,
  "id": 123,
  "message": "Contact form submitted successfully"
}
```

**Error Responses:**

**400 Bad Request** - Missing required fields:
```json
{
  "message": "All fields are required"
}
```

**409 Conflict** - Duplicate unread submission:
```json
{
  "message": "You have an existing unread inquiry from [date]. Please wait until your previous inquiry is reviewed before submitting a new one.",
  "code": "DUPLICATE_SUBMISSION",
  "existingSubmissionId": 123
}
```

**500 Internal Server Error** - Server error:
```json
{
  "message": "Failed to process contact form. Please try again later."
}
```

**Notes:**
- Submissions are automatically saved to PostgreSQL database
- Email notification is sent to admin (if EMAIL env var is set)
- Duplicate submission check: prevents new submissions if user has an unread submission
- Submission status is set to "new" by default

---

## Admin API

### Get Submissions

Retrieve all contact form submissions, optionally filtered by status.

**Endpoint:** `GET /api/admin/submissions`

**Query Parameters:**
- `status` (optional): Filter by status
  - `all` - All submissions (default)
  - `new` - Unread submissions
  - `read` - Read submissions
  - `replied` - Submissions with replies
  - `archived` - Archived submissions

**Example Request:**
```
GET /api/admin/submissions?status=new
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "123",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "subject": "Project Inquiry",
      "message": "I would like to know more...",
      "status": "new",
      "submittedAt": "2024-01-15T10:30:00.000Z",
      "readAt": null,
      "replies": [
        {
          "message": "Thank you for your inquiry...",
          "sentAt": "2024-01-15T11:00:00.000Z",
          "sentBy": "Admin"
        }
      ]
    }
  ]
}
```

**Error Response (500):**
```json
{
  "success": false,
  "error": "Error message"
}
```

**Notes:**
- Submissions are ordered by `submitted_at` DESC (newest first)
- Replies are included as an array for each submission
- Empty replies array if no replies exist

---

### Send Reply

Send an email reply to a contact form submission.

**Endpoint:** `POST /api/admin/reply`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "id": 123,
  "replyMessage": "Thank you for your inquiry. We will get back to you soon.",
  "recipientEmail": "john@example.com",
  "recipientName": "John Doe",
  "subject": "Re: Project Inquiry"
}
```

**Field Validation:**
- `id`: Required, integer (submission ID)
- `replyMessage`: Required, string
- `recipientEmail`: Required, valid email format
- `recipientName`: Optional, string
- `subject`: Optional, string (defaults to original subject)

**Success Response (200):**
```json
{
  "success": true
}
```

**Error Responses:**

**400 Bad Request** - Missing required fields:
```json
{
  "success": false,
  "error": "Missing required fields"
}
```

**404 Not Found** - Submission not found:
```json
{
  "success": false,
  "error": "Submission not found"
}
```

**500 Internal Server Error** - Server error:
```json
{
  "success": false,
  "error": "Error message"
}
```

**Notes:**
- Email is sent via Nodemailer (Gmail)
- Reply is saved to `contact_replies` table
- Submission status is automatically updated to "replied"
- Original message is included in email reply

---

### Delete Submission

Delete a contact form submission and all associated replies.

**Endpoint:** `DELETE /api/admin/delete`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "id": 123
}
```

**Field Validation:**
- `id`: Required, integer (submission ID)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Submission deleted successfully"
}
```

**Error Responses:**

**400 Bad Request** - Missing submission ID:
```json
{
  "success": false,
  "error": "Missing submission ID"
}
```

**404 Not Found** - Submission not found:
```json
{
  "success": false,
  "error": "Submission not found"
}
```

**500 Internal Server Error** - Server error:
```json
{
  "success": false,
  "error": "Error message"
}
```

**Notes:**
- Deletion is cascaded to related replies (via foreign key constraint)
- Operation is permanent and cannot be undone

---

### Update Submission Status

Update the status of a contact form submission.

**Endpoint:** `PATCH /api/admin/update-status`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "id": 123,
  "status": "read"
}
```

**Field Validation:**
- `id`: Required, integer (submission ID)
- `status`: Required, one of: `new`, `read`, `replied`, `archived`

**Success Response (200):**
```json
{
  "success": true
}
```

**Error Responses:**

**400 Bad Request** - Invalid request:
```json
{
  "success": false,
  "error": "Error message"
}
```

**500 Internal Server Error** - Server error:
```json
{
  "success": false,
  "error": "Error message"
}
```

**Notes:**
- When status is set to "read", `read_at` timestamp is updated
- `updated_at` timestamp is always updated

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Duplicate submission |
| 500 | Internal Server Error |

## Rate Limiting

Currently, there is no rate limiting implemented. **Consider adding rate limiting in production.**

## Error Handling

All API endpoints follow a consistent error response format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

## Database Connection

All endpoints that interact with the database automatically initialize the database connection and create tables if they don't exist. This happens on first request.

## CORS

CORS is handled by Next.js. In production, ensure proper CORS configuration if accessing APIs from different domains.

---

**Last Updated:** 2024


