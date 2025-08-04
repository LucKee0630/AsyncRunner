package sandbox;

public class Main {

	public static void main(String[] args) throws Exception {
		
		//スレッドを生成する
		Thread thread1 = new Thread(new Runner("Runner 1"));
		Thread thread2 = new Thread(new Runner("Runner 2"));
		
		//スレッドその1の処理を開始する
		thread1.start();
		
		//スレッドその1の終了を
		//thread1.join();
		
		//スレッドその2の処理を開始する
		thread2.start();
	}

}
