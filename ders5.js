import java.util.Scanner;

public class ReqemSayi {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Ədəd daxil edin: ");
        int n = sc.nextInt();

        int say = String.valueOf(Math.abs(n)).length();
        System.out.println(n + " ədədinin rəqəmlərinin sayı: " + say);
    }
}
