import '@fontsource/carter-one';
import '@fontsource/roboto';

import Brand from "./components/Brand.tsx";
import TextBox from "./components/Common/TextBox.tsx";
import Button from "./components/Common/Button.tsx";
import {useState} from "react";
import {getChatCompletion} from "./lib/chatController.ts";
import {storeEmbeddingFromContext} from "./lib/augmentedGeneration.ts";
import moviesText from './assets/data.txt?raw';


function App() {
    const [isLoading, setIsLoading] = useState(false);
    const [input, setInput] = useState("");
    const [result, setResult] = useState("");

    async function handleButtonClick() {
        setIsLoading(true);
        // if (input !== "") {
        //     const response = await getChatCompletion(input);
        //     setResult(response);
        // }

        const chunks = moviesText
            .split(/\n\s*\n/)
            .map(s => s.trim())
            .filter(Boolean);

        await storeEmbeddingFromContext(chunks);

        setIsLoading(false);
    }

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setInput(event.target.value);
    }

  return (
    <>
      <section
        id="center"
        className="flex grow flex-col place-content-center place-items-center gap-6.25 max-lg:gap-4.5 max-lg:px-5 max-lg:pt-8 max-lg:pb-6"
      >
          <Brand/>
          <section
          id={'input-area'}
          className={'w-full flex flex-col items-center justify-start px-20 py-10 gap-6'}
          >
              <TextBox id={"user-input"} placeholder={'Hello'} onChange={handleInputChange} />
              <Button onClick={handleButtonClick}
              >{isLoading? "Loading..." : "Start"}</Button>
          </section>
          <section
              id={'output-area'}
              >
              <p id={"output-text"}>{result}</p>
          </section>
      </section>
    </>
  )
}

export default App
