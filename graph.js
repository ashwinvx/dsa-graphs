class Node {
  constructor(value, adjacent = new Set()) {
    this.value = value;
    this.adjacent = adjacent;
  }
}

class Graph {
  constructor() {
    this.nodes = new Set();
  }

  // this function accepts a Node instance and adds it to the nodes property on the graph
  addVertex(vertex) {
    this.nodes.add(vertex);
  }

  // this function accepts an array of Node instances and adds them to the nodes property on the graph
  addVertices(vertexArray) {
    for (let vertex of vertexArray) {
      this.addVertex(vertex);
    }
  }

  // this function accepts two vertices and updates their adjacent values to include the other vertex
  addEdge(v1, v2) {
    v1.adjacent.add(v2);
    v2.adjacent.add(v1);
  }

  // this function accepts two vertices and updates their adjacent values to remove the other vertex
  removeEdge(v1, v2) {
    v1.adjacent.delete(v2);
    v2.adjacent.delete(v1);
  }

  // this function accepts a vertex and removes it from the nodes property, it also updates any adjacency lists that include that vertex
  removeVertex(vertex) {
    for (let node of this.nodes) {
      if (node.adjacent.has(vertex)) {
        node.adjacent.delete(vertex);
      }
    }
    this.nodes.delete(vertex);
  }

  // this function returns an array of Node values using DFS iteratively
  depthFirstSearchIterative(start) {
    const stack = [start];
    const seen = new Set(stack);
    const result = [];
    while (stack.length) {
      let currentVertex = stack.pop();
      result.push(currentVertex.value);
      for (let neighbor of currentVertex.adjacent) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          stack.push(neighbor);
        }
      }
    }
    return result;
  }

  // this function returns an array of Node values using DFS recursively
  depthFirstSearchRecursive(start) {
    const seen = new Set();
    const result = [];
    function traverse(vertex) {
      if (!vertex) {
        return null;
      }
      seen.add(vertex);
      result.push(vertex.value);
      for (let neighbor of vertex.adjacent) {
        if (!seen.has(neighbor)) {
          return traverse(neighbor);
        }
      }
    }
    traverse(start);
    return result;
  }

  // this function returns an array of Node values using BFS
  breadthFirstSearch(start) {
    const queue = [start];
    const seen = new Set(queue);
    const result = [];
    while (queue.length) {
      let currentVertex = queue.shift();
      result.push(currentVertex.value);
      for (let neighbor of currentVertex.adjacent) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return result;
  }

  //this function returns true if nodes are connected using BFS
  areConnectedBFS(node1, node2) {
    const queue = [node1];
    const seen = new Set(queue);
    while (queue.length) {
      let currentVertex = queue.shift();
      if (currentVertex === node2) return true;
      for (let neighbor of currentVertex.adjacent) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return false;
  }

  //this function returns true if nodes are connected using DFS iteratively
  areConnectedDFSIterative(node1, node2) {
    const stack = [node1];
    const seen = new Set(stack);
    while (stack.length) {
      let currentVertex = stack.pop();
      if (currentVertex === node2) return true;
      for (let neighbor of currentVertex.adjacent) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          stack.push(neighbor);
        }
      }
    }
    return false;
  }

  //this function returns true if nodes are connected using DFS recursively
  areConnectedDFSRecursive(node1, node2, seen = new Set(node1)) {
    if (node1 === node2) return true;
    for (let neighbor of node1.adjacent) {
      if (!seen.has(neighbor)) {
        seen.add(neighbor);
        this.areConnectedDFSRecursive(neighbor, node2, seen);
      }
    }
    return false;
  }
}

module.exports = { Graph, Node }