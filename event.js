// make tomato
        function changeBg(){
            document.body.style.backgroundColor = 'tomato';
        }

        // makeblue
        const btnMakeBlue = document.getElementById('btn-make-blue');
        // console.log(btnMakeBlue)
        btnMakeBlue.onclick = function (){
            document.body.style.backgroundColor = 'blue';
        }
        // make purple
        const btnMakePurple = document.getElementById('btn-make-purple');
        // console.log(btnMakePurple)
        btnMakePurple.onclick = makePurple;

        function makePurple(){
            document.body.style.backgroundColor = 'purple';
        }

        // make green 
        document.getElementById('btn-make-green').addEventListener('click', function makeGreen(){
            document.body.style.backgroundColor = 'green';
        })