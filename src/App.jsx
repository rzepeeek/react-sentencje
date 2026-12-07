import { useEffect, useState } from 'react';
import Formularz from './Formularz.jsx';
import ListaSentencji from './ListaSentencji.jsx';
function App() {
 const [lista, setLista] = useState([]);
 useEffect(() => {
 async function wczytaj() {
 const odpowiedz = await fetch('/sentencje.json');
 const dane = await odpowiedz.json();
 setLista(dane);
 }
 wczytaj();
 }, []);
 function dodaj(tekst) {
 const nowa = { id: Date.now(), tekst: tekst };
 setLista([nowa, ...lista]);
 }
 return (
 <main>
 <h1>Sentencje</h1>
 <Formularz onDodaj={dodaj} />
 <ListaSentencji lista={lista} />
 </main>
 );
}
export default App;