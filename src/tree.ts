// type TreeData = {
//   id: number;
//   title: string;
//   children?: TreeData[]
// }

interface TreeData {
  id: number;
  title: string;
  children?: TreeData[];
}

const treeData: TreeData = {
  id: 1,
  title: "root",
  children: [
    {
      id: 2,
      title: "child1",
      children: [
        {
          id: 3,
          title: "child of child1",
        },
      ],
    },
    {
      id: 4,
      title: "child2",
      children: [
        {
          id: 5,
          title: "child of child2",
        },
        {
          id: 6,
          title: "child2 of child2",
        },
        {
          id: 7,
          title: "child3 of child2",
        },
      ],
    },
  ],
};

function deleteNode(id: number, node: TreeData = treeData) {
  const foundIndex = node.children?.findIndex((item) => item.id === id);

  if (foundIndex !== -1 && foundIndex !== undefined) {
    node.children?.splice(foundIndex, 1);
    return;
  } else {
    if (node.children) {
      for (let i = 0; i < node.children.length; i++) {
        deleteNode(id, node.children[i]!);
      }
    }
  }
}

deleteNode(6);
