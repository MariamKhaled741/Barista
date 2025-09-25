

function Student (name,id,grade,department){
        this.name=name;
        this.id=id;
        this.grade=grade;
        this.department=department;
}

Student.prototype.gpa=function (sub1,sub2,sub3,sub4){
    let result = (sub1+sub2+sub3+sub4)/4;
    return result;
}


let ali = new Student(ali,123,3,general);

let ali.gpa()


