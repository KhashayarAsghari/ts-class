// type Accesses = "create" | "read" | "update" | "delete"

// type User = {
//     id: number;
//     fName: string;
//     lName: string;
// }

// // DRY => Don't Repeat Yourself
// type Admin = User & {
//     accesses: Accesses[];
// }

// const guest: User = {
//     id: 1,
//     fName: "Rick",
//     lName: "Sanchez"
// }

// const admin1: Admin = {
//     id: 2,
//     fName: "Morty",
//     lName: "Smith",
//     accesses: ["create"]
// }

type Accesses = "create" | "read" | "update" | "delete";

interface User {
  id: number;
  fName: string;
  lName: string;
}

interface Admin extends User {
    accesses: Accesses[]
}

const admin1: Admin = {
    accesses: [],
    id: 5,
    fName: "Morty",
    lName: "Smith"
}