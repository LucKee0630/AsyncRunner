package sandbox;

//非同期処理の内容を定義するためのクラス
public class Runner implements Runnable {
	
	//表示用文字列
	private final String sentence;
	
	//コンストラクタ
	//表示用文字列を受け取る
	public Runner(String sentence) {
		this.sentence = sentence;
	}
	
	//Runnable.runを実装する
	//ただ文字列を100回表示するだけのメソッド
	@Override
	public void run() {
		for(int i = 0; i < 100; i++) {
			System.out.println(sentence);
		}
	}
}
