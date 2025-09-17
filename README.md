# hackathon_daviselab_backend
This repository consists the code related to the hackathon organised by davise lab on 17/09/2025 for the backend track

I have implemented three routes out of 4:
1) /upload (POST) : in this you need an authtoken for each user to upload file.
Use formdata in body part to send file using KEY="file" Value=<i>file_upload_as_you_want</i>
<br>
For authorization I have given a test token <a>eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMkFyIiwiaWF0IjoxNzU4MTE4Mzk4fQ.UYKJkF3fxn9Qpu3IDcMKjrcosYbcNRH8SxZRD6Vd6xs</a>

2) /files (GET) : fetches all files

3) /file/:id (POST) : use auth bearer token as provided
for <i>id param</i> fileId given to you once at the time of file upload.
<br>
<br>
For signing JWT token i have used
<br>
<code>
const getJWTToken = (tokenData) => {
    return jwt.sign(tokenData, "mernw@#$");
};</code>