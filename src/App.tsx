import '@fontsource/carter-one';
import '@fontsource/roboto';

import Brand from "./components/Brand.tsx";
import TextBox from "./components/Common/TextBox.tsx";
import Button from "./components/Common/Button.tsx";
import {useState} from "react";
import {getChatCompletion} from "./lib/chatController.ts";

function App() {
    const [isLoading, setIsLoading] = useState(false);
    const [input, setInput] = useState("");
    const [result, setResult] = useState("");

    async function handleButtonClick() {
        if (input === "") return;
        setIsLoading(true);
        try {
            const response = await getChatCompletion(input);
            setResult(response);
        } catch (error) {
            console.log(error);
            setResult("Something went wrong!");
        } finally {
            setIsLoading(false);
            setInput("")
        }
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
          { result && <section
              id={'output-area'}
          >
              <p id={"output-text"}
              className={"whitespace-pre-line text-lg leading-relaxed"}
              >
              {result}</p>
          </section>}
          <section
          id={'input-area'}
          className={'w-full flex flex-col items-center justify-start px-20 py-10 gap-6'}
          >
              <TextBox id={"user-input"} placeholder={'Hello'} onChange={handleInputChange} disabled={isLoading} value={input} />
              <Button onClick={handleButtonClick} disabled={isLoading}
              >{isLoading? "Loading..." : "Start"}</Button>
          </section>
      </section>
    </>
  )
}

export default App
