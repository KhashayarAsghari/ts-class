interface User {
  readonly id: number;
  fName: string;
  lName: string;
  role: "admin" | "user";
  email?: string;
}

type RequiredTest = Required<User>

const users: User[] = [
  {
    id: 1,
    fName: "Rick",
    lName: "Sanchez",
    role: "admin"
  },
  {
    id: 2,
    fName: "Morty",
    lName: "Smith",
    role: "user"
  }
]

// utility types
function create(userData: Omit<User, "id">) {
  return {
    id: Math.random(),
    ...userData,
  }
}

create({
  fName: "Lary",
  lName: "Smith",
  role: "user"
})

type PickedUser = Pick<User, "id" | "fName">

function findUser(id: Pick<User, "id">) {

}

function findUser2(id: User["id"]) {

}

findUser({
  id: 4
})

findUser2(5)


type Test = Omit<User, "fName">

type test2 = {
  id: number;
  lName: string;
  role: "admin" | "user";
  email?: string;
}

type test3 = {
  id: number;
}

type test4 = Pick<User, "id">

type testPartial = Partial<Omit<User, "id">>


function updateUser(id: User["id"], userData: Omit<Partial<User>, "id">) {
  
}

updateUser(5, {
  email: "harchi@alaki.com"
})

type ReadonlyType = Readonly<User>