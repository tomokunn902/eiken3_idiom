 // indexeddbからデータ取得
 let key;
 let exa1;
 let exa2;
 let exa3;
 let trans;
 // eiken関数
  function eiken3(){
    const request = indexedDB.open("idiom-list",1);
      request.onsuccess = function(event){
        let db = event.target.result;
        const tr = db.transaction(["idiom"],"readonly");
        const store = tr.objectStore("idiom");
        const index = store.index("searchIndex");// インデックス検索

        const getRequest = store.getAll();
        getRequest.onsuccess = function(event) {
          const request = event.target.result;
          let currentIndex = Math.floor(Math.random()*((request.length + 1) - 0)) + 0;

          const keyRequest = store.get(currentIndex);
          keyRequest.onsuccess = function(event) {
            key = event.target.result;
          
            exa1 = key.exa1;
            exa2 = key.exa2;
            exa3 = key.exa3;
            trans = key.japanese;
            document.getElementById("words-text").value = key.english;
            // 発音する
              const utterance = new SpeechSynthesisUtterance();
              utterance.text = document.getElementById("words-text").value;
              utterance.lang = "en-US";
              utterance.rate = 0.8;
              utterance.pitch = 1.0; 
              speechSynthesis.speak(utterance);

            document.getElementById("exa1").value = "";
            document.getElementById("exa2").value = "";
            document.getElementById("exa3").value = "";
            document.getElementById("trans").value = "";
            
          }
        }
      }
  }