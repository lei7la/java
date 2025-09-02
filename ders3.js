import java.util.Scanner;

public class BolenCemi {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Ədəd daxil edin: ");
        int n = sc.nextInt();

        int cem = 0;
        for (int i = 1; i <= n; i++) {
            if (n % i == 0) {
                cem += i;
            }
        }
        System.out.println(n + " ədədinin bölənlərinin cəmi: " + cem);
    }
}
