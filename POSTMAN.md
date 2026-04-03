# Postman Collection

You can import this into Postman to test the API easily.

Create a new environment in Postman with these variables:
- `base_url`: http://localhost:3000
- `token`: (will be set automatically after login)

## Collection Structure

### Authentication
1. Login
   - POST {{base_url}}/api/auth/login
   - Body: {"email": "admin@example.com", "password": "admin123"}
   - Test script to save token:
   ```javascript
   if (pm.response.code === 200) {
       const response = pm.response.json();
       pm.environment.set("token", response.data.token);
   }
   ```

2. Register User (Admin)
   - POST {{base_url}}/api/auth/register
   - Headers: Authorization: Bearer {{token}}
   - Body: {"name": "New User", "email": "user@example.com", "password": "password123", "role": "editor"}

### Records
1. List Records
   - GET {{base_url}}/api/records?page=1&limit=10
   - Headers: Authorization: Bearer {{token}}

2. Get Record
   - GET {{base_url}}/api/records/1
   - Headers: Authorization: Bearer {{token}}

3. Create Record
   - POST {{base_url}}/api/records
   - Headers: Authorization: Bearer {{token}}
   - Body: 
   ```json
   {
     "amount": 50.00,
     "type": "expense",
     "category": "food",
     "date": "2024-03-15",
     "notes": "Lunch"
   }
   ```

4. Update Record
   - PUT {{base_url}}/api/records/1
   - Headers: Authorization: Bearer {{token}}
   - Body: {"amount": 55.00, "notes": "Updated lunch"}

5. Delete Record
   - DELETE {{base_url}}/api/records/1
   - Headers: Authorization: Bearer {{token}}

### Dashboard
1. Summary
   - GET {{base_url}}/api/dashboard/summary
   - Headers: Authorization: Bearer {{token}}

2. Trends
   - GET {{base_url}}/api/dashboard/trends?year=2024
   - Headers: Authorization: Bearer {{token}}

3. Categories
   - GET {{base_url}}/api/dashboard/categories?type=expense
   - Headers: Authorization: Bearer {{token}}

### Users (Admin)
1. List Users
   - GET {{base_url}}/api/users
   - Headers: Authorization: Bearer {{token}}

2. Get User
   - GET {{base_url}}/api/users/1
   - Headers: Authorization: Bearer {{token}}

3. Update User
   - PUT {{base_url}}/api/users/1
   - Headers: Authorization: Bearer {{token}}
   - Body: {"name": "Updated Name", "role": "viewer"}

4. Toggle User Status
   - POST {{base_url}}/api/users/1/toggle-status
   - Headers: Authorization: Bearer {{token}}
