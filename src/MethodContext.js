import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,
    subscribe() {
        this.handler = () => {
            this.count++;
        };
        EventEmitter.on('click', this.handler);
    },
    unsubscribe() {
        EventEmitter.off('click', this.handler);
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },
    second() {
        // здесь ничего писать не нужно
    },
};