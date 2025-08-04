








//awaitはasync内部、Promise内部、module内部でしか使えない
const c = await (async () => { return "str"; })().then((str) => { console.log(str); });


for (let i = 0; i < 4; i++) {
	//起動する
	experiment("ex" + i + "-")
		//成功した場合の処理を書く
		.then(console.log)
		//失敗した場合の処理を書く
		.catch(console.log)
		//正否を問わず行う処理を書く
		.finally(() => { console.log("finally") });
}

//サーバ経由でない場合はエラーを吐くため、html側のtype="module"を消し、下記のラムダ式の中に上記の処理を移すと同等のことができる

/*
//その場でasyncを使うための雑ラムダ
(async () => {
	
})();
*/

function experiment(head) {

	//値を返すための約束
	//内部でawaitを使うためにasyncを付けているが、本来は使わない
	//resolve(名称不問)を、結果を引数に呼び出すことで値を返し、then内のコールバックを呼び出す
	//rejectも同様だが、こちらはcatch内のコールバックを呼び出す
	return new Promise(async (resolve, reject) => {

		//100回の表示ループ
		for (let i = 0; i < 100; i++) {
			console.log(head + i);

			//『何もしない』を待機する
			//これが無いと、それぞれの処理が速すぎてただの同期処理になってしまう
			await (async () => { })();
		}

		//結果を返す
		resolve(head + "finished");

		//結果を返した後もreturnが無い限りは処理が続く
		console.log("resolved");

		//2つ目以降のresolve及びrejectは無視される
		resolve(head + "finished");
		reject("error");
	});
}

