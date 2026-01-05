const form = document.getElementById('search-form');
const input = document.getElementById('word-input');
const results = document.getElementById('results');
const errorMessage = document.getElementById('error-message');

// Free Dictionary API endpoint
const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const word = input.value.trim();

  // Clear previous results and error
  results.innerHTML = '';
  errorMessage.classList.add('hidden');

  if (!word) {
    errorMessage.textContent = "Please enter a word!";
    errorMessage.classList.remove('hidden');
    return;
  }

  try {
    const response = await fetch(API_URL + word);
    if (!response.ok) throw new Error("Word not found");

    const data = await response.json();
    displayWordData(data[0]);

  } catch (err) {
    errorMessage.textContent = "Error: Word not found or API issue.";
    errorMessage.classList.remove('hidden');
  }
});

function displayWordData(wordData) {
  const wordTitle = document.createElement('h2');
  wordTitle.textContent = wordData.word;
  results.appendChild(wordTitle);

  // Pronunciation audio
  if (wordData.phonetics && wordData.phonetics.length > 0) {
    const audioUrl = wordData.phonetics.find(p => p.audio)?.audio;
    if (audioUrl) {
      const audioBtn = document.createElement('button');
      audioBtn.textContent = "Play Pronunciation";
      audioBtn.classList.add('audio-btn');
      audioBtn.addEventListener('click', () => new Audio(audioUrl).play());
      results.appendChild(audioBtn);
    }
  }

  // Definitions
  wordData.meanings.forEach(meaning => {
    const partOfSpeech = document.createElement('h3');
    partOfSpeech.textContent = meaning.partOfSpeech;
    results.appendChild(partOfSpeech);

    meaning.definitions.forEach(def => {
      const defEl = document.createElement('p');
      defEl.classList.add('definition');
      defEl.textContent = `Definition: ${def.definition}`;
      results.appendChild(defEl);

      if (def.example) {
        const exampleEl = document.createElement('p');
        exampleEl.textContent = `Example: ${def.example}`;
        results.appendChild(exampleEl);
      }

      if (def.synonyms && def.synonyms.length > 0) {
        const synEl = document.createElement('p');
        synEl.textContent = `Synonyms: ${def.synonyms.join(', ')}`;
        results.appendChild(synEl);
      }
    });
  });
}
