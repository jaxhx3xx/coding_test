function solution(q, r, code) {
    var answer = '';
    let arr = code.split("");
    for(let i=0; i<code.length; i++){
        if(i%q==r){
            answer+=arr[i];
        }
    }
    return answer;
}