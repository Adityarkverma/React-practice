const useTraverseTree = () => {
  function insertNode(tree, folderId, item, isFolder) {
    if (tree.isFolder && tree.id === folderId) {
      tree.items.unshift({
        id: new Date().getTime(),
        name: item,
        isFolder,
        items: [],
      });
      return tree;
    }

    let latestNode = [];
    latestNode = tree.items.map((ob) => {
      return insertNode(ob, folderId, item, isFolder);
    });

    return { ...tree, items: latestNode };
  }

  const deleteNode = (tree, folderId) => {
    if (tree.id === folderId) return null;

    // If it's a folder, recursively check its children
    if (tree.isFolder && tree.items) {
      return {
        ...tree,
        items: tree.items
          .map((item) => deleteNode(item, folderId))
          .filter((item) => item !== null), // Remove the null (deleted) entries
      };
    }

    return tree;
  };

  return { insertNode, deleteNode };
};

export default useTraverseTree;
