const requests = {}

// Ask for each address only once, then reuse the answer
export default function loadJson(url) {
  if (!requests[url]) {
    requests[url] = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        return response.json()
      })
      .catch((error) => {
        delete requests[url] // forget a failed request, so "Try again" can ask again
        throw error
      })
  }
  return requests[url]
}
