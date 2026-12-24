
type ObjectType = {
  [key: string]: {
    title: string;
    value: number
  } 
}

const data: ObjectType = {
  "dfdfg-dfnjhookjhwnf-sdfgn23sd": {
    title: "asdf",
    value: 234
  }
}

type RecordType = Record<string, {title: string; value: number}>