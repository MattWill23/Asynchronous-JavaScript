//video 1:

console.log(1);
console.log(2);

setTimeout(() => {
    console.log('callback function fired');
}, 2000);

console.log(3);
console.log(4);

//video 2+3+4:
const getTodos = () => {

const request = new XMLHttpRequest();

request.addEventListener('readystatechange', () => {
    //console.log(request, request.readyState);
    if(request.readyState === 4 && request.status === 200) {
callback();
    } else if(request.readyState === 4) {
callback();
    }
});

request.open('GET', 'https://jsonplaceholder.typicode.com/todos/');
request.send();

};

getTodos((err, data) => {
    console.log('callback fired');
if(err){
        console.log(err);
} else {
            console.log(data);
}
});

console.log(3);
console.log(4);