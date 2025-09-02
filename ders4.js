import java.util.Scanner;

public class BolenHasil {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Ədəd daxil edin: ");
        int n = sc.nextInt();

        long hasil = 1;
        for (int i = 1; i <= n; i++) {
            if (n % i == 0) {
                hasil *= i;
            }
        }
        System.out.println(n + " ədədinin bölənlərinin hasili: " + hasil);
    }
}
