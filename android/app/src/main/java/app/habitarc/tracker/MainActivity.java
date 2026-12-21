package app.habitarc.tracker;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public final class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // The Capacitor bridge is created during super.onCreate().
        registerPlugin(HabitArcTicketPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
