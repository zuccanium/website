import { useState } from "react";
import { CompilationUnit, compilationUnitToIL, ILCode, ILInterpreter, lexicalDataToCompilationUnit, setConsoleLog, TOKEN_TYPE, tokenize } from "../../../../h-diminished/compiler.ts"

const memoryCap = 1024;
const defaultCode = `class Buh {
    String[] buhs;
    
    void ctor(String one, String two) {
        this.buhs = String@2;
        this.buhs#0 = one;
        this.buhs#1 = two;
    }
}

class Main {
    static Int32 b;

    static void Main() {
        Buh myBuh = Buh~("yeah", "no??");

        Console:WriteLine$(myBuh.buhs#0);
        Console:WriteLine$(myBuh.buhs#1);
    }
}`;

function HDiminishedCompiler() {
  const [code, setCode] = useState<string>(defaultCode);
  const [output, setOutput] = useState<string>("");
  const [currentTokenized, setCurrentTokenized] = useState<(TOKEN_TYPE | number | string)[]>();
  const [currentTree, setCurrentTree] = useState<CompilationUnit>();
  const [currentIl, setCurrentIl] = useState<ILCode>();
  const [currentInterpreter, setCurrentInterpreter] = useState<ILInterpreter>();

  let locallyUpdatingOutput = output;

  setConsoleLog(function() {
    const newLines = [];

    for(let i = 0; i < arguments.length; i++) {
      let arg = arguments[i];

      let value = "";

      switch(typeof arg) {
        case "number":
        case "bigint":
        case "boolean":
        case "function":
        case "object":
          value = arg.toString();

          break;
        case "string":
        case "symbol":
          value = `"${String(arg)}"`

          break;
        case "undefined":
          value = "undefined"
      }

      locallyUpdatingOutput += value + "\n";
    }

    setOutput(locallyUpdatingOutput);
  })

  const handleRun = () => {
    try {
      const currentTokenized = tokenize(code);
      const currentTree = lexicalDataToCompilationUnit(currentTokenized!);
      const currentIl = compilationUnitToIL(currentTree);
      const currentInterpreter = new ILInterpreter(currentIl);
      
      currentInterpreter!.setup(memoryCap);
      currentInterpreter!.run();
      
      setCurrentTokenized(currentTokenized);
      setCurrentTree(currentTree);
      setCurrentIl(currentIl);
      setCurrentInterpreter(currentInterpreter);
    } catch(e) {
      console.log(e)
    }
  };

  const handleTree = () => {
    if (currentTree == null) {
      console.log("run the program first")

      return;
    }

    console.log(currentTree);
  };

  const handleIl = () => {
    if (currentIl == null) {
      console.log("run the program first")

      return;
    }

    console.log(currentIl);
  };
  
  const handleClear = () => {
    setOutput("");
  };

  return (
    <main className="m-0 p-0 flex flex-col h-screen">
      <div className="h-9 w-full border-b" />
      <div className="m-1 space-x-1 **:p-2 [&_button]:border">
        <span>cool compiler</span>
        <button onClick={handleRun}>run</button>
        <button onClick={handleTree}>view syntax tree</button>
        <button onClick={handleIl}>view il</button>
        <button onClick={handleClear}>clear</button>
        <a href="https://github.com/zuccanium/h-diminished/blob/main/README.md">view info</a>
      </div>
      <div className="flex overflow-hidden h-full">
        <textarea
          className="flex-1 border"
          name=""
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <textarea
          className="flex-1 border"
          name=""
          value={output}
          readOnly
        />
      </div>
    </main>
  );
}

export default HDiminishedCompiler;