import java.util.Scanner;

public class ReqemCemi {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Ədəd daxil edin: ");
        int n = sc.nextInt();

        int cem = 0;
        n = Math.abs(n); 
        while (n > 0) {
            cem += n % 10;
            n /= 10;
        }
        System.out.println("Rəqəmlərin cəmi: " + cem);
    }
}
