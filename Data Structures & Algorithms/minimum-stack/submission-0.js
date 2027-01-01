class MinStack {
    constructor() {
        this.store = [];
        this.size = 0;
        this.minStore = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.store.push(val);
        this.size++;

        if(this.minStore.length === 0){
            this.minStore.push(val);
        }else{
            this.minStore.push(Math.min(val , this.minStore[this.minStore.length - 1]));
        }
        return this.store;
    }

    /**
     * @return {void}
     */
    pop() {
        if(this.size === 0) return null;
        this.size--;
        this.minStore.pop();
        return this.store.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.size === 0 ? null : this.store[this.size - 1];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.size === 0 ? null : this.minStore[this.minStore.length -1];
    }
}
