import '@fontsource/carter-one';
import '@fontsource/roboto';

import Brand from "./components/Brand.tsx";

function App() {

  return (
    <>
      <section
        id="center"
        className="flex grow flex-col place-content-center place-items-center gap-6.25 max-lg:gap-4.5 max-lg:px-5 max-lg:pt-8 max-lg:pb-6"
      >
        <Brand/>
      </section>
    </>
  )
}

export default App
