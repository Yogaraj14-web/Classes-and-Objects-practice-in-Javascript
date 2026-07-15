class product{
    constructor(ptitle,pprice){
        this.price = pprice;
        this.title = ptitle;
    }
    displayDetails(){
        console.log(`the product name is ${this.title} and their price is ${this.price}Rs`);

    }
}
let p1=new product("Goldwinner half litre",90);
let p2=new product("palm oil",76);
p1.displayDetails();
p2.displayDetails();