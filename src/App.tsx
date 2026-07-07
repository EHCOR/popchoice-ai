import '@fontsource/carter-one';
import '@fontsource/roboto';

import Brand from "./components/Brand.tsx";
import TextBox from "./components/Common/TextBox.tsx";
import Button from "./components/Common/Button.tsx";
import {useState} from "react";

function App() {
    const [isLoading,setIsLoading] = useState(false);

function handleSubmit() {
    setIsLoading(true);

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
              <TextBox placeholder={'Hello'}/>
              <Button onClick={handleSubmit}
              >{isLoading? "Loading..." : "Start"}</Button>
          </section>
      </section>
    </>
  )
}

export default App
