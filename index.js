var flag = false;
var a = "";
var b = "";
var si = "";
var count = 0;
var isClicked = false;
var po=0;
var c=0;
var l=0;

for (var i = 0; i < 14; i++) {

    document.querySelectorAll(".calc")[i].addEventListener("click", function () {

        b += this.textContent;

        document.querySelector("h2").innerHTML = b;

    });

}


document.querySelector(".clear").addEventListener("click", function () {

    document.querySelector("h2").innerHTML = "";

    isClicked = false;
    flag = false;

    a = "";
    b = "";

    count = 0;

    obj.firstnumber = "";
    obj.lastnumber = "";
    obj.operator = "";

});



const obj = {

    firstnumber: "",
    operator: "",
    lastnumber: "",
    result: "",
    reset: ""

};

document.querySelector(".point").addEventListener("click",function(){
    b+=this.textContent;
  a+=this.textContent
  
});
for (var j = 0; j < 4; j++) {

    document.querySelectorAll(".sign")[j].addEventListener("click", function () {


        isClicked = false;

        flag = true;

       po=0;
        si = obj.operator;


        obj.operator = this.textContent;


        count++;


        if (count == 1) {

            obj.firstnumber = a;

            a = "";

        }

        else if (count > 1) {

            obj.firstnumber = operato(
                si,
                obj.firstnumber,
                obj.lastnumber
            );

            a = "";

        }


    });

}




for (var i = 0; i < 10; i++) {

    document.querySelectorAll(".num")[i].addEventListener("click", function () {


        a += this.textContent;


        isClicked = true;


        if (flag == true && isClicked == true) {

            flag = false;

        }


        if (count > 0) {

            obj.lastnumber = a;

        }


    });

}




document.querySelector(".equal").addEventListener("click", function () {


    var r = operato(
        obj.operator,
        obj.firstnumber,
        obj.lastnumber
    );
   if(isNaN(r)){
    obj.result="ERROR";

   }else{
          obj.result=r;
   }
        document.querySelector("h2").textContent = obj.result;


     

    isClicked = false;

    flag = false;


    a = "";

    b = "";
    po=0;

    count = 0;


    obj.firstnumber = "";

    obj.lastnumber = "";

    obj.operator = "";


});




function operato(operator, fnum, lnum) {


    if (operator == "+") {

        return Number(fnum) + Number(lnum);

    }


    else if (operator == "-") {

        return Number(fnum) - Number(lnum);

    }


    else if (operator == "*") {

        return Number(fnum) * Number(lnum);

    }


    else if (operator == "/") {

        return Number(fnum) / Number(lnum);

    }


}