function getMonthName(monthnumber){
    const months = ["January","Febuary","March","April","May","June","July","August","September","October","November","December"];
    
    if(monthnumber > 12 || monthnumber <1){
        return "invalid month";
    } else if(monthnumber === 1){
        return months[0];
    } else if(monthnumber === 2){
        return months[1];
    } else if(monthnumber === 3){
        return months[2];
    } else if(monthnumber === 4){
        return months[3];
    } else if(monthnumber === 5){
        return months[4];
    } else if(monthnumber === 6){
        return months[5];
    } else if(monthnumber === 7){
        return months[6];
    } else if(monthnumber === 8){
        return months[7];
    } else if(monthnumber === 9){
        return months[8];
    } else if(monthnumber === 10){
        return months[9];
    } else if(monthnumber === 11){
        return months[10];
    } else if(monthnumber === 12){
        return months[11];
    }

}

    console.log(getMonthName(8));
    module.exports = getMonthName;