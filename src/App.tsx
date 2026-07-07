import '@fontsource/carter-one';
import '@fontsource/roboto';

import Brand from "./components/Brand.tsx";
import TextBox from "./components/Common/TextBox.tsx";
import Button from "./components/Common/Button.tsx";

function App() {

  return (
    <>
      <section
        id="center"
        className="flex grow flex-col place-content-center place-items-center gap-6.25 max-lg:gap-4.5 max-lg:px-5 max-lg:pt-8 max-lg:pb-6"
      >
          <Brand/>
          <section
          id={'input-area'}
          className={'grow w-full h-full flex flex-col items-center justify-center px-20 py-10 gap-6'}
          >
              <TextBox placeholder={'Hello'}/>
              <Button>Start</Button>
          </section>
      </section>
    </>
  )
}

export default App
