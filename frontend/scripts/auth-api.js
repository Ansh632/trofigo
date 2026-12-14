export function registerUser(userData) {
  const promise = fetch('https://trofigo-api.duckdns.org/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  })
    .then((response) => {

      if (!response.ok) {
        throw new Error(`Failed to register user: HTTP ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      return data;
    });

  return promise;


}