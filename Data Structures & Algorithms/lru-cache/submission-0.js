class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map();          // key → Node

        // Dummy head & tail to avoid null checks
        this.head = new Node(0, 0);    // most recently used side
        this.tail = new Node(0, 0);    // least recently used side
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    // Remove a node from the doubly linked list
    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    // Insert a node right after head (most recently used position)
    insertAtHead(node) {
        node.next = this.head.next;
        node.prev = this.head;
        this.head.next.prev = node;
        this.head.next = node;
    }

    get(key) {
        if (!this.map.has(key)) return -1;

        let node = this.map.get(key);
        this.remove(node);             // detach from current position
        this.insertAtHead(node);       // move to front (most recent)
        return node.value;
    }

    put(key, value) {
        if (this.map.has(key)) {
            let node = this.map.get(key);
            node.value = value;        // update value
            this.remove(node);
            this.insertAtHead(node);   // mark as most recent
            return;
        }

        let newNode = new Node(key, value);
        this.map.set(key, newNode);
        this.insertAtHead(newNode);

        // If over capacity, evict the least recently used (node before tail)
        if (this.map.size > this.capacity) {
            let lru = this.tail.prev;  // least recently used
            this.remove(lru);
            this.map.delete(lru.key);
        }
    }
}