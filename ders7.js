import java.util.Scanner;

public class ReqemHasil {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Ədəd daxil edin: ");
        int n = sc.nextInt();

        int hasil = 1;
        n = Math.abs(n);
        while (n > 0) {
            hasil *= n % 10;
            n /= 10;
        }
        System.out.println("Rəqəmlərin hasili: " + hasil);
    }
}
