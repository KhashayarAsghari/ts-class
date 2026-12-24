
type SumFnType = (x: number, y: number) => number 

const sumFn:SumFnType = (num1, num2) => num1 + num2 

type NoReturnFnType = () => void

const noReturnFn: NoReturnFnType = () => {
  console.log("hi")
  return "hi"
} 

const result = noReturnFn();

sumFn(5,3)


type NeverFnType = () => never


const neverFn: NeverFnType = () => {
    throw new Error()
}


function sum(...numbers: number[]): number {
  return numbers.reduce((prev, curr) => prev + curr, 0)
}

sum(2,9,7,8,5,7)


type DynamicSum = (...numbers: number[]) => number

const dynamicSumFn: DynamicSum = (...numbers) => numbers.reduce((prev, curr) => prev + curr, 0)