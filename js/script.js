// WS05 student starter / opiskelijan aloituspohja
// Complete the TODOs. This file is intentionally unfinished.
// Täydennä TODO-kohdat. Tämä tiedosto on tarkoituksella keskeneräinen.

const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

// Exercises 1 and 3 / Harjoitukset 1 ja 3

// Validator jota voi käyttää useampaan arvoon
const validate = (element, errorElement, maxLength, minLength = 1) => {
    const trimmedText = element.value.trim();

    let validated = false;

    // Jos pituus on mini määrä niin antaa virhe viestin
    if (trimmedText.length < minLength) {
        errorElement.textContent = "Kirjoita Jotain!";
    // Jos pituus on maksimi määrä niin antaa virhe viestin
    } else if (trimmedText.length > maxLength) {
        errorElement.textContent = "Liian Iso!";
    // Jos menee läpi niin ei anna virheviestiä ja validated on True
    } else {
        errorElement.textContent = "";
        validated = true;
    }

    console.log(trimmedText);
    console.log(validated);

    // Palauttaa onnistuiko validaatio
    return validated;
}

animalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // jokainen arvo validetaan erikseen, voin asettaa minkä elementin, virheviestin ja pituus määrän
    const nameValidated = validate(animalName, nameError, 64);
    const speciesValidated =  validate(animalSpecies, speciesError, 64);
    const noteValidated =  validate(careNote, noteError, 150);

    // Jos kaikki tuovat True niin tallentaa arvon LocalStorageen
    if (nameValidated && speciesValidated && noteValidated) {
        
        const localItem = {
            name: animalName.value.trim(),
            species: animalSpecies.value.trim(),
            note: careNote.value.trim()
        };

        localStorage.setItem("ws05Animal", JSON.stringify(localItem));
        
        console.log(localItem);
    }


    // TODO: Clear previous errors / Tyhjennä edelliset virheet.
    // TODO: Read and trim values / Lue ja trimmaa kenttien arvot.
    // TODO: Validate and show errors / Validoi ja näytä virheet.
    // TODO: If valid, show the result / Näytä hyväksytty tulos.
    // TODO: Create { name, species, note } and save it as JSON.
    // TODO: Luo { name, species, note } ja tallenna se JSON-tekstinä.
});



// Exercise 2 / Harjoitus 2
const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();
    discountMessage.textContent = "";

    // Muuttaa syötteet numeroiksi
    const yearlyPayment = Number(animalType.value);
    const years = Number(yearsInput.value);

    // Laskee hinnan
    let calculatedCost = yearlyPayment * years;

    // Laskee alennuksen jos on yli 2 vuotta
    if (years > 2) {
        calculatedCost *= 0.8;
        discountMessage.textContent += "20%  alennus yli 2 vuodesta";
    }

    // Laskee alennuksen jos vähintään yli 5 vuotta
    if (years >= 5) {
        calculatedCost -= 5;
        discountMessage.textContent += " sekä 5 € alennus vähintään 5 vuodesta.";
    }

    // Näyttää alennetun hinnan ja näyttää hinnan kahdella desimaalilla
    cost.textContent = "Yhteensä: " + calculatedCost.toFixed(2) + " €";

    // TODO: Convert input values with Number().
    // TODO: Muunna syötteet numeroiksi Number()-funktiolla.
    // TODO: Calculate the price and apply discounts.
    // TODO: Laske hinta ja alennukset.
    // TODO: Show the result / Näytä tulos.
});

// Exercise 4 / Harjoitus 4
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    const localAnimal = localStorage.getItem("ws05Animal");
    //const lsOlio = JSON.parse(localAnimal);

    console.log(localAnimal);
    savedAnimal.textContent = localAnimal;

    //console.log(lsOlio);
    //savedAnimal.textContent = lsOlio;

    // TODO: Read ws05Animal. Handle null before using JSON.parse().
    // TODO: Lue ws05Animal. Tarkista null ennen JSON.parse()-muunnosta.
    // TODO: Display name, species and note with textContent.
    // TODO: Näytä nimi, laji ja muistio textContent-ominaisuudella.
}

loadButton.addEventListener("click", loadAnimal);
clearButton.addEventListener("click", function () {
    localStorage.removeItem("ws05Animal");
    savedAnimal.textContent = "";

    // TODO: Remove ws05Animal and update the displayed result.
    // TODO: Poista ws05Animal ja päivitä sivulla näkyvä tulos.
});

loadAnimal();

// TODO: Call loadAnimal() here to restore data when the page opens.
// TODO: Kutsu loadAnimal() tässä, jotta tiedot palautuvat sivun avautuessa.
