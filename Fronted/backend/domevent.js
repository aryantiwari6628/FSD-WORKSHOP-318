import{EventEmitter} from "node:events";

function createDomElement(){
    const emitter = new EventEmitter();

    return{
    addEventListener(evenName, callback){
        emitter.on(eventName, callback);
    },
    removeEventListener(eventName,callback){
        emitter.off(eventName,callback);
    },
    dispatchEvent(event){
        emitter.emit(event.type,event);
    },
};
}

//create a dom like element
const button = createDomElement();
button.addEventListener("click", ()=>{
    console.log("Button clicked!");
}

//event listener 
function handleClick(event) {
    console.log("Second handler:", event.detail);
}

//register event
button.addEventListener("click", handleClick);

//trigger event
button.dispatchEvent({ 
    type: "click",
    detail:"Hello from Node.js",
});

//Remove listner
button.removeEventListener("click", handleClick);
