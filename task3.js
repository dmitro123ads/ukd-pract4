function equals(a, b) {
    
    if (a < b) {
        console.log('a < b')
    }
    else if (a > b) {
        console.log('a > b')
    }
    else if (a == b) {
        console.log('a = b')
    }
    else if (a !== b) {
        console.log('різний тип')
    }
}
equals(1, 2)
equals(2, 1)
equals(1, 1)
equals(1, 'str')