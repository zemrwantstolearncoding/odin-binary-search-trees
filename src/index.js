import "./styles.css";

/**
 *
 */
class Queue {
	constructor(value) {
		this.items = [];
		this.items.push(value);
	}

	enqueue(value) {
		this.items.push(value);
	}

	dequeue() {
		if (!this.items.length) {
			return null;
		}
		return this.items.shift();
	}

	isEmpty() {
		if (this.items.length) {
			return false;
		}
		return true;
	}
}

/**
 *
 */
class Node {
	constructor(value) {
		this.value = value;
		this.leftNode = null;
		this.rightNode = null;
	}
}

/**
 *
 */
class Tree {
	constructor(array) {
		this.array = array;
		this.root = null;
	}

	createBST(array, start, end) {
		if (start > end) {
			return null;
		}

		const mid = Math.floor((start + end) / 2);

		const root = new Node(array[mid]);
		root.leftNode = this.createBST(array, start, mid - 1);
		root.rightNode = this.createBST(array, mid + 1, end);

		return root;
	}

	buildTree() {
		const uniqueArray = [...new Set(this.array)];
		uniqueArray.sort((a, b) => a - b);
		this.root = this.createBST(uniqueArray, 0, uniqueArray.length - 1);
	}

	insert(value) {
		let current = this.root;
		let keepGoing = true;
		while (keepGoing) {
			if (value < current.value) {
				if (!current.leftNode) {
					current.leftNode = new Node(value);
					keepGoing = false;
				}
				current = current.leftNode;
			} else {
				if (value === current.value) {
					return;
				}
				if (!current.rightNode) {
					current.rightNode = new Node(value);
					keepGoing = false;
				}
				current = current.rightNode;
			}
		}
	}

	deleteItem(value, modifiedTarget = this.root, modifiedPrev = null) {
		let target = modifiedTarget;
		let prev = modifiedPrev;
		let keepGoing = true;
		while (keepGoing) {
			if (!target) {
				return;
			}
			if (value < target.value) {
				prev = target;
				target = target.leftNode;
			} else if (value > target.value) {
				prev = target;
				target = target.rightNode;
			} else {
				keepGoing = false;
			}
		}

		if (!target.leftNode && !target.rightNode) {
			if (!prev) {
				this.root = null;
				return;
			}
			if (value < prev.value) {
				prev.leftNode = null;
			} else {
				prev.rightNode = null;
			}
		} else if (!target.leftNode) {
			if (!prev) {
				this.root = target.rightNode;
				return;
			}
			if (value < prev.value) {
				prev.leftNode = target.rightNode;
			} else {
				prev.rightNode = target.rightNode;
			}
		} else if (!target.rightNode) {
			if (!prev) {
				this.root = target.leftNode;
				return;
			}
			if (value < prev.value) {
				prev.leftNode = target.leftNode;
			} else {
				prev.rightNode = target.leftNode;
			}
		} else {
			let inorder = target.rightNode;
			while (inorder.leftNode) {
				inorder = inorder.leftNode;
			}
			target.value = inorder.value;
			this.deleteItem(target.value, target.rightNode, target);
		}
	}

	find(value) {
		let target = this.root;
		while (target) {
			if (value < target.value) {
				target = target.leftNode;
			} else if (value > target.value) {
				target = target.rightNode;
			} else {
				return target;
			}
		}
		return null;
	}

	levelOrderForEach(doSomething) {
		if (!doSomething) {
			throw new Error("No callback function provided.");
		}
		let current = this.root;
		if (!current) {
			return;
		}
		const nodeQueue = new Queue(current);
		while (!nodeQueue.isEmpty()) {
			current = nodeQueue.dequeue();
			doSomething(current);
			if (current.leftNode) {
				nodeQueue.enqueue(current.leftNode);
			}
			if (current.rightNode) {
				nodeQueue.enqueue(current.rightNode);
			}
		}
	}

	inOrderForEach(doSomething, current = this.root) {
		if (!doSomething) {
			throw new Error("No callback function provided.");
		}
		if (!current) {
			return;
		}

		this.inOrderForEach(doSomething, current.leftNode);
		doSomething(current);
		this.inOrderForEach(doSomething, current.rightNode);
	}

	preOrderForEach(doSomething, current = this.root) {
		if (!doSomething) {
			throw new Error("No callback function provided.");
		}
		if (!current) {
			return;
		}

		doSomething(current);
		this.preOrderForEach(doSomething, current.leftNode);
		this.preOrderForEach(doSomething, current.rightNode);
	}

	postOrderForEach(doSomething, current = this.root) {
		if (!doSomething) {
			throw new Error("No callback function provided.");
		}
		if (!current) {
			return;
		}

		this.postOrderForEach(doSomething, current.leftNode);
		this.postOrderForEach(doSomething, current.rightNode);
		doSomething(current);
	}

	getHeight(node) {
		if (!node) {
			return -1;
		}

		return (
			1 +
			Math.max(
				this.getHeight(node.leftNode),
				this.getHeight(node.rightNode),
			)
		);
	}

	height(value) {
		const node = this.find(value);
		if (!node) {
			return null;
		}
		return this.getHeight(node);
	}

	depth(value) {
		let current = this.root;
		let res = 0;
		while (current.value !== value) {
			if (value < current.value) {
				if (!current.leftNode) {
					return null;
				}
				current = current.leftNode;
			} else {
				if (!current.rightNode) {
					return null;
				}
				current = current.rightNode;
			}
			res += 1;
		}
		return res;
	}

	isBalancedUtil(current = this.root) {
		if (!current) {
			return 0;
		}

		const leftHeight = this.isBalancedUtil(current.leftNode);
		const rightHeight = this.isBalancedUtil(current.rightNode);

		if (leftHeight === -1 || rightHeight === -1) {
			return -1;
		}
		if (Math.abs(leftHeight - rightHeight) > 1) {
			return -1;
		}

		return 1 + Math.max(leftHeight, rightHeight);
	}

	isBalanced() {
		return this.isBalancedUtil() >= 0;
	}

	reBalance() {
		const values = [];
		this.inOrderForEach((node) => {
			values.push(node.value);
		});
		this.array = values;
		this.root = this.createBST(this.array, 0, this.array.length - 1);
	}
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
	if (node === null) {
		return;
	}
	if (node.right !== null) {
		prettyPrint(
			node.rightNode,
			`${prefix}${isLeft ? "│   " : "    "}`,
			false,
		);
	}
	console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
	if (node.leftNode !== null) {
		prettyPrint(
			node.leftNode,
			`${prefix}${isLeft ? "    " : "│   "}`,
			true,
		);
	}
};

const randomArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const BSTree = new Tree(randomArray);
BSTree.buildTree();
BSTree.insert(13);
BSTree.insert(2);
BSTree.deleteItem(7);
BSTree.deleteItem(9);
BSTree.deleteItem(8);
console.log(BSTree.find(67));
console.log(BSTree.find(2));
prettyPrint(BSTree.root);
try {
	BSTree.levelOrderForEach((node) => {
		console.log(node.value);
	});
} catch (e) {
	console.error(e);
}
prettyPrint(BSTree.root);

try {
	BSTree.inOrderForEach((node) => {
		console.log(node.value);
	});
} catch (e) {
	console.error(e);
}

prettyPrint(BSTree.root);

try {
	BSTree.preOrderForEach((node) => {
		console.log(node.value);
	});
} catch (e) {
	console.error(e);
}

prettyPrint(BSTree.root);

try {
	BSTree.postOrderForEach((node) => {
		console.log(node.value);
	});
} catch (e) {
	console.error(e);
}

prettyPrint(BSTree.root);

console.log(BSTree.height(4));
console.log(BSTree.depth(3));
console.log(BSTree.isBalanced());
BSTree.reBalance();
prettyPrint(BSTree.root);
console.log(BSTree.isBalanced());
